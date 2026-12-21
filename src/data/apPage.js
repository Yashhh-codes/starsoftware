// The AP automation page's words, as the Star team wrote them in
// src/data/apAutomation.html (sent Nov 2). Used by the rebuilt page
// (/ap-automation/redesign). In strings, **x** is bold and _x_ is emphasis.

export const hero = {
  crumb: ['Home', 'Agents', 'AP automation'],
  title: 'AP automation, run by an AP agent.',
  text: "Star's AP agent is AP automation software that takes every supplier invoice from intake to a posted, scored record in nine steps: it reads the invoice, verifies the vendor, matches it to the PO and receipt, checks the contract and your policy, decides, and writes to your ERP. Your team sees only the exceptions.",
  ctas: [['Request a demo', '#demo'], ['See the nine steps', '#how']],
  note: "Send ten real invoices before the call and we'll run the agent on them live.",
  video: {
    caption: ['Star AP agent · AP automation walkthrough · INV-48213', '9 steps · 0 touches'],
  },
};

export const logos = {
  text: 'Trusted by finance, purchasing and quality teams at',
  names: ['Nucor Skyline', 'American Piping Products', 'Mitsubishi Electric', 'Coilplus', 'Invera', 'Willbanks'],
};

export const what = {
  kicker: 'Accounts payable automation, defined',
  heading: 'What is an AP agent, and how is it different from AP automation?',
  answers: [
    ['An AP agent', 'is AI software that runs the accounts payable process end to end. It takes in supplier invoices, extracts the data, verifies the vendor, matches each invoice to the purchase order and goods receipt, checks contract pricing and company policy, decides what to do, explains the decision, and posts the result to the ERP. People handle only the exceptions it routes to them.'],
    ['AP automation', '(accounts payable automation) is the broader practice of replacing manual accounts payable steps with software: keying invoices, checking for duplicates, matching, GL coding, chasing approvals, scheduling payments and posting. Traditional AP automation software moves invoices through fixed workflow steps and leaves the judgement calls to people; an AP agent reads the surrounding context and makes the call, asking a person only when its confidence is below the threshold you set.'],
  ],
  glance: {
    title: 'Star AP agent at a glance',
    rows: [
      ['Category', 'AP automation · AI AP agent'],
      ['Input', 'Email, upload, supplier portal, API'],
      ['Matching', '2-way and 3-way, line level'],
      ['Accuracy', '99.3% on invoices, no templates'],
      ['Decides on', 'PO, receipt, contract, vendor file, policy'],
      ['Posts to', 'SAP, NetSuite, Dynamics 365, QuickBooks, Sage, Oracle, Invex'],
      ['Industries', 'Manufacturing · Metals & steel · Wholesale distribution'],
      ['Go-live', 'First live invoices in about two weeks'],
      ['Results', '85% faster AP · 90% fewer errors · 99% less keying'],
    ],
  },
};

// Steps: [number, name, title, text, evidence]
export const steps = {
  kicker: 'How the AP agent works',
  heading: 'How the AP agent processes an invoice: nine steps in about fifteen seconds.',
  lede: 'The same sequence you see running in the animation above. Each step leaves a record of what was checked, against what, and why.',
  items: [
    ['01', 'INTAKE', 'Receive and separate', 'The invoice arrives by email, upload, portal or API. Attachments such as packing slips or bills of lading are split and linked.', 'INV-48213.pdf + BOL-55102.jpg · _2 documents linked_'],
    ['02', 'EXTRACT', 'Read every field and line', 'Header fields, line items, taxes and payment terms, each with a confidence score and the position on the page it came from.', '14 fields · 3 lines · conf _0.993_'],
    ['03', 'VENDOR', 'Verify the supplier', 'Name, tax ID, remit-to and bank details are checked against the vendor file. A change arriving by email is held until verified.', 'VND-0192 · _6/6 checks_'],
    ['04', 'MATCH', 'Two-way and three-way', 'Lines are matched to the purchase order and goods receipt inside your price and quantity tolerances. Variances are named, not just flagged.', 'PO-41882 · GRN-2290 · **Δ +$500 on line 1**'],
    ['05', 'QUALITY', 'Check what the PO requires', 'Where a purchase order calls for inspection or certification documents, the agent confirms they are present and in spec before payment.', 'Inspection record · _in spec_'],
    ['06', 'CONTRACT', 'Check the agreed price', 'Unit prices and freight are checked against the supply agreement, including index-linked clauses and lane rates.', 'MSA-NSS-26 §3.2 · index adj. _+$12.50/t explains Δ_'],
    ['07', 'POLICY', 'Apply your rules', 'Approval limits, tolerance bands, non-PO routing and early-payment rules, written in plain language and applied the same way every time.', 'within 3% / $500 → _auto-post allowed_'],
    ['08', 'DECIDE', 'Post, route, request or hold', 'The agent posts clean invoices, routes variances to the right approver, requests credits from suppliers, or holds anything suspicious, with the reason written out.', '_Posted_ · reason: index clause covers variance'],
    ['09', 'SCORE', 'Score and record', 'Every invoice gets a confidence score and an audit entry linking each value and decision to its source. Low scores go to a person.', 'score _0.97_ · 0 touches · 4.4 s'],
  ],
};

export const fraud = {
  kicker: 'Invoice fraud detection',
  heading: 'Invoice fraud detection in AP automation: eight checks before a dollar moves.',
  lede: 'Most invoice fraud is quiet: a bank account changed by email, an invoice sent twice, a total nudged up, a vendor that was never real. The AP agent runs these checks on every invoice, and an invoice that fails any of them is held before it reaches the ERP.',
  checks: [
    ['Duplicate and double billing', 'Exact and fuzzy matching against paid history: same vendor, amount and date with a different invoice number still gets caught, as does the same invoice resent through a different channel.'],
    ['Bank-detail change hold', 'A new account or remit-to address freezes payment until it is verified against the number already on the vendor file, never against a number in the email that asked for the change.'],
    ['Vendor authentication', 'Legal name, tax ID, address and bank account are checked against the vendor master and the W-9 on file; new vendors are screened against sanctions and watch lists before their first payment.'],
    ['Sender and domain check', "The address an invoice arrives from is compared with the vendor's known domains. Look-alike domains and free-mail senders for established vendors are flagged."],
    ['Document tampering', 'PDF metadata, fonts and edit history are examined for signs the file was altered after it was issued, such as a changed total or bank line pasted over the original.'],
    ['Atypical amount detection', "Each invoice is compared with the vendor's own history: amount, frequency, line mix and unit prices. An invoice that sits outside the pattern is routed for review with the comparison shown."],
    ['Match and contract evidence', 'Nothing posts without a PO, receipt or contract clause that explains it. Round-number invoices with no PO, or quantities above what was received, are held.'],
    ['Segregation of duties', 'The person who creates or changes a vendor cannot approve its invoices or release its payments. Every approval and release is logged with who, when and why.'],
  ],
  held: {
    label: 'Example of a held invoice',
    chip: 'Held · 2 checks failed',
    ref: 'HF-20911 · Halston Logistics · $724.00',
    rows: [
      ['Duplicate', 'same vendor, amount and load reference as HF-20788, paid 27 Feb. Similarity 0.97.'],
      ['Bank change', 'remit-to account ending 4471 differs from the account on file (8820). Change request arrived by email from a free-mail address.'],
      ['Next step', 'AP calls the vendor on the number on file. The invoice stays held until the call is logged.'],
    ],
  },
};

// Modules: [icon, name, text]
export const modules = {
  kicker: 'AP automation, module by module',
  heading: 'What AP automation covers: everything the AP desk does, in one AP agent.',
  lede: 'Start with the step that costs the most time; the rest share the same engine, rules and audit trail.',
  items: [
    ['mail', 'Invoice capture', 'Email inbox, portals, scans and API. Multi-invoice PDFs split; exact and near-duplicates held on arrival.'],
    ['doc', 'Data extraction', 'Every field and line item without supplier templates. Lines must sum to the total; low confidence goes to a person.'],
    ['check', '2-way and 3-way matching', 'Line by line to PO and receipt with tolerances per vendor, amount or category.'],
    ['layers', 'GL coding and cost splits', 'Accounts, cost centers and department splits from vendor history and your rules, applied consistently.'],
    ['shield', 'Approvals and controls', 'Limits by amount, division and match status. Bank-detail changes never pay until verified. Every answer logged.'],
    ['clock', 'Payments and discounts', 'Terms read as text; payment scheduled inside the discount window; ACH, wire or e-check with remittance sent.'],
  ],
};

export const rules = {
  kicker: 'Rules',
  heading: 'How does the AP agent learn your AP policy?',
  lede: "You don't rebuild your policy as workflow diagrams. The documents your controller already keeps, the AP policy, supplier terms and the approval matrix, are read the same way invoices are, and each clause becomes a rule in the **Modify Rules** screen with the sentence it came from attached.",
  qa: [
    ['Where do the rules come from?', 'From your own documents. The agent proposes a rule per clause; nothing is active until someone on your team switches it on.'],
    ['What happens before a rule goes live?', 'It is run against your last 30 days of invoices so you can see exactly which ones it would have posted, routed or held, before it touches a live one.'],
    ['Who maintains them?', 'Finance, in plain language. Change a tolerance or an approver and the next invoice follows the new rule; the old version stays in the audit trail.'],
  ],
  app: {
    label: 'Star Automation: Modify Rules screen with rules derived from the AP policy',
    title: 'Modify Rules',
    sub: 'Invoice · 7 active rules · source: AP_Policy_rev14.pdf',
    add: '+ Add rule',
    source: ['AP_Policy_rev14.pdf · §4.2', 'Invoices ', 'within 3% or $500 of the purchase order, whichever is lower, may be posted without further approval', '. Larger variances are referred to the category owner.'],
    head: ['Rule', 'Applies to', 'Action', 'Source'],
    // [id, name, applies to, action, source, on]
    rows: [
      ['R-104', 'Variance ≤ 3% or $500', 'PO-backed', 'Post', '§4.2', true],
      ['R-105', 'Variance above limit', 'PO-backed', 'Route → category owner', '§4.2', true],
      ['R-109', 'No PO on invoice', 'All vendors', 'Code from history → dept. owner', '§4.3', true],
      ['R-112', 'Prompt-pay terms present', 'All vendors', 'Schedule inside window', '§6.1', true],
      ['R-118', 'Bank detail changed', 'All vendors', 'Hold → callback', '§7.4', false],
    ],
    test: ['Tested on last 30 days · 214 invoices', '198 post · 11 route · 5 hold · 0 conflicts'],
  },
};

export const learning = {
  kicker: 'Learning',
  heading: 'Does the AP agent get more accurate over time?',
  lede: 'Yes, and in a way you can see. The agent only asks a person when its confidence is below the threshold you set. Each answer is stored as a named rule with the person who gave it, so the same question is never asked twice and the exception rate keeps falling.',
  qa: [
    ['What decides whether a person is asked?', 'A confidence score on every decision. Above your threshold the invoice posts; below it the agent stops and shows the evidence. It does not guess.'],
    ['What happens to the answer?', 'It becomes a rule in the same screen as your policy rules, with the invoice it came from and the colleague who answered. You can edit or retire it like any other.'],
    ['What does that look like after two months?', 'In a typical rollout, exceptions fall from around 40 per 100 invoices in week one to single digits by week eight, with the remaining ones concentrated in new vendors and contract changes.'],
  ],
  report: {
    label: 'Star Automation: Report screen showing exceptions per 100 invoices falling over eight weeks',
    chartLabel: 'Exceptions per 100 invoices fell from 42 in week 1 to 6 in week 8',
    title: 'Report · Exceptions',
    sub: 'Invoice · per 100 invoices · last 8 weeks',
    chip: '−86%',
  },
  chat: [
    ['Asked · J. Alvarez, Purchasing', 'Halston Logistics sent a freight invoice with no PO, $184. Code to 6210 Freight?'],
    ['Answered', 'Yes, when under $500 and the load reference matches a receipt.'],
    ['Captured as', '**R-121** · freight, no PO, < $500, load matches receipt → post to 6210 · _applied 37 times since_'],
  ],
};

export const stats = {
  heading: 'AP automation results finance teams see in the first month.',
  items: [
    ['85%', 'increase in AP efficiency'],
    ['90%', 'decrease in human error'],
    ['99%', 'reduction in manual data entry'],
    ['10M+', 'documents behind the pre-trained models'],
  ],
};

export const terms = {
  kicker: 'From free text to a payment date',
  heading: '"2% 10, net 45" becomes a scheduled payment, not a note in the margin.',
  lede: 'Most invoices carry their terms as a line of text. The AP agent turns that line into a discount window, a due date and a payment run, then shows the saving next to the invoice in your workspace.',
  checks: [
    '**Every discount window used**, not only the ones someone happened to spot before the run.',
    '**Credit notes netted** against the right invoice before payment goes out.',
    '**Repeat invoices stopped** by comparing against paid history, exact and near matches.',
    '**Price variances held** at the limits you set per vendor, category or amount.',
  ],
  app: {
    label: 'Star Automation: invoice INV-58217 with payment terms converted into a scheduled payment',
    file: 'INV-58217.pdf',
    sub: 'Invoice · Star Invoice Model · Northline Supply',
    chip: 'In Process',
    // [field, value, confidence, highlighted]
    fields: [
      ['invoice_date', '12 Mar 2026', '99.7%'],
      ['payment_terms', '2% 10, Net 45', '98.9%', true],
      ['total', '$18,400.00', '99.9%'],
      ['discount_window', 'until 22 Mar', 'derived'],
      ['net_due', '26 Apr', 'derived'],
    ],
    schedule: 'Payment schedule',
    marks: [['Received', '12 Mar'], ['Pay', '21 Mar'], ['Window ends', '22 Mar'], ['Net due', '26 Apr']],
    save: [['Scheduled', '21 Mar · day 9'], ['Discount', '$368.00'], ['Pay', '$18,032.00']],
    foot: ['Terms read as text → due date, window and payment set', '0 touches'],
  },
};

export const integrations = {
  kicker: 'Integration',
  heading: 'AP automation that posts to the ERP you already run. Every sync logged.',
  lede: 'The AP agent writes validated vendor bills, attachments and payment schedules directly into your finance system, and keeps a line-by-line record of what it wrote.',
  systems: ['SAP S/4HANA', 'NetSuite', 'Dynamics 365', 'QuickBooks', 'Sage Intacct', 'Oracle', 'Invex', 'Salesforce', 'Snowflake', 'REST API'],
  logLabel: 'Example sync log',
  // [verb, line]
  log: [
    ['POST', '/netsuite/vendorbill · INV-48213 · $45,750.00 · _201 created_ · bill #10421'],
    ['PUT', '/netsuite/vendorbill/10421/attachments · INV-48213.pdf, BOL-55102.jpg · _ok_'],
    ['POST', '/snowflake/ap_invoices · 1 row · _ok_'],
    ['POST', '/payments/schedule · 2026-03-22 · 2/10 discount **$368.00** · _ok_'],
    ['LOG', 'decision=post reason="index clause §3.2 covers +$500" score=0.97 touches=0'],
  ],
};

export const generations = {
  kicker: 'Three generations of AP software',
  heading: 'OCR reads. AP automation routes. An AP agent decides.',
  items: [
    ['Invoice OCR', "Turns a PDF into fields. Accuracy depends on templates per supplier, and every decision after capture is still a person's job."],
    ['AP automation software', 'Adds workflow: duplicates, 2-way matching, approval routing and ERP export. Faster, but variances, non-PO invoices and contract pricing still queue for review.'],
    ['AP agent (Star)', 'Reads the invoice _and_ the PO, receipt, contract, vendor file and policy, then decides and explains. People see only what falls below the confidence threshold they set.'],
  ],
};

// Cases: [kind, customer, text, photo, photo description]
export const cases = {
  kicker: 'Customers',
  heading: 'AP automation case studies: real invoices, real results.',
  link: 'Read the story',
  items: [
    ['Invoice automation', 'Nucor Skyline', 'Supplier invoices captured and matched automatically, with the AP team working from an exceptions list instead of an inbox.', '/ap/img/ap-case-steel.webp', '/our-story/success-story-nucor-skyline-transforms-financial-operations-with-invoice-automation/'],
    ['Payments · 3,000+ invoices a month', 'Friedman', 'High-volume payables moved from manual keying to validated posting, with payment runs scheduled against terms.', '/ap/img/ap-case-payments.webp', '/our-story/friedman-steel-streamlines-payments-with-automation-solution/'],
    ['AP automation', 'Apollo Scientific', 'Invoice capture, coding and approvals on one platform, connected to the existing ERP without re-platforming.', '/ap/img/ap-case-lab.webp', '/our-story/success-story-apollo-scientific-transforms-operations-with-ap-automation/'],
  ],
};

export const industries = {
  kicker: 'AP automation by industry',
  heading: 'AP automation for metals and steel, manufacturing and wholesale distribution.',
  lede: 'The same AP agent, tuned to the invoices each industry actually receives. Star started in metals and manufacturing, where invoices are PO-backed, priced by weight and tied to receiving and quality records, and the same checks carry over to distribution.',
  items: [
    {
      id: 'ap-automation-metals-steel',
      name: 'Metals & steel',
      title: 'AP automation for the metals and steel industry',
      text: 'Accounts payable automation for steel service centers, mills, metal distributors and fabricators. The AP agent reads mill and supplier invoices priced per ton, CWT or pound, matches invoiced weight to scale tickets and receiving, applies index-linked contract pricing and surcharges, and holds payment until the test certificate (MTR or COA) linked to the heat or lot is on file.',
      points: ['Weight and quantity tolerances per product group', 'Index-linked and surcharge clauses checked against the supply agreement', 'Certificate gate: no certificate, no payment', 'Posts to STRATIX, eSTELPLAN, Invex, SAP and NetSuite'],
      link: ['AP automation for steel and metals', '/industries/metal-service-centers/'],
      photo: '/ap/img/ap-ind-steel.webp',
    },
    {
      id: 'ap-automation-manufacturing',
      name: 'Manufacturing',
      title: 'AP automation for manufacturing',
      text: 'Accounts payable automation for discrete and process manufacturers with high volumes of PO-backed supplier invoices. The AP agent matches every line to the purchase order and goods receipt, codes materials, tooling, MRO and freight to the right accounts and cost centers, splits plant costs, and routes only variances to the buyer who owns the PO.',
      points: ['Three-way matching at line level, including partial and multi-PO deliveries', 'Plant and department cost splits from the PO', 'Non-PO MRO and services invoices routed by vendor history', 'Posts to SAP S/4HANA, Dynamics 365, Epicor, Infor and NetSuite'],
      link: ['AP automation for manufacturers', '/industries/steel-metal-manufacturing/'],
      photo: '/ap/img/ap-ind-mfg.webp',
    },
    {
      id: 'ap-automation-wholesale-distribution',
      name: 'Wholesale & distribution',
      title: 'AP automation for wholesale distribution',
      text: 'Accounts payable automation for wholesalers and distributors handling thousands of supplier invoices a month across branches. The AP agent captures invoices from supplier portals, EDI and email, reconciles them against receiving by branch, applies rebates, credits and promotional pricing, and keeps early-payment discounts from slipping past the window.',
      points: ['Branch-level receiving and multi-location approval routing', 'Credit notes, rebates and promotional price checks', 'Early-payment discount capture at volume', 'Posts to NetSuite, Dynamics 365, Sage Intacct, QuickBooks and Oracle'],
      link: ['AP automation for distributors', '/industries/wholesale-distribution/'],
      photo: '/ap/img/ap-ind-dist.webp',
    },
  ],
};

export const roi = {
  kicker: 'AP automation ROI',
  heading: 'AP automation ROI: what does your AP desk cost today?',
  lede: 'Move the sliders. The estimate uses the 85% reduction in handling time our customers average; your demo will use your real figures.',
  // [key, label, min, max, step, start]
  inputs: [
    ['inv', 'Invoices per month', 100, 20000, 100, 1500],
    ['min', 'Minutes per invoice, today', 3, 40, 1, 12],
    ['rate', 'Fully loaded hourly cost ($)', 20, 90, 1, 38],
    ['disc', 'Early-pay discounts missed per month ($)', 0, 25000, 250, 2000],
  ],
  outputs: {
    hours: 'AP hours returned per month',
    year: 'estimated annual saving',
    cost: 'your manual cost per invoice',
    fte: 'FTE capacity freed for supplier work',
  },
  note: 'Estimate only. Labour saving = invoices × minutes × 85% × hourly cost; discounts counted at 70% capture. Software cost not included.',
};

export const faq = {
  heading: 'AP automation and AP agent questions finance teams ask',
  links: [],
  items: [
    ['What is an AP agent?', 'AI software that runs the accounts payable process end to end: intake, extraction, vendor verification, matching, contract and policy checks, decision, and posting to the ERP. People handle only the exceptions it routes to them.'],
    ['What is AP automation?', 'The use of software to replace the manual steps in accounts payable: keying invoices, checking duplicates, matching to POs and receipts, GL coding, chasing approvals, scheduling payments and posting to the ERP.'],
    ['What is the difference between an AP agent and AP automation software?', 'AP automation software moves invoices through fixed workflow steps and leaves judgement calls to people. An AP agent reads the surrounding context (PO, receipt, contract, vendor file, policy), makes the decision, explains it, and asks a person only when its confidence is below the threshold you set.'],
    ["How accurate is Star's AP agent?", 'Star targets 98% field-level extraction accuracy and reaches 99.3% on invoices in production, without supplier templates. Values below the confidence threshold go to a person, never a guess.'],
    ['Does it do 2-way and 3-way matching?', 'Yes. Each invoice is matched two-way to the purchase order and three-way to the goods receipt, line by line, within the price and quantity tolerances you configure.'],
    ['Which ERPs does it integrate with?', 'SAP S/4HANA, NetSuite, Microsoft Dynamics 365, QuickBooks, Sage Intacct, Oracle and Invex, plus Salesforce, Snowflake and a REST API. Validated data posts directly and every sync is logged.'],
    ['How does it prevent duplicate and fraudulent payments?', 'Every invoice is checked against paid history with exact and fuzzy matching; bank-detail changes are held until verified against the vendor file; nothing posts until the checks pass, and each decision carries an audit entry.'],
    ['What does AP automation for manufacturing need to handle?', 'Mostly PO-backed supplier invoices: line-level matching to the purchase order and goods receipt, partial and multi-PO deliveries, coding of materials, tooling, MRO and freight to the right accounts and plant cost centers, and routing only variances to the buyer who owns the PO.'],
    ['How is AP automation different for the metals and steel industry?', 'Invoices are priced per ton, CWT or pound, carry surcharges and index-linked contract pricing, and are tied to a heat or lot with a test certificate (MTR or COA). The agent matches invoiced weight to scale tickets and receiving, checks the supply agreement, and holds payment until the certificate is on file.'],
    ['What does AP automation for wholesale distribution include?', 'Capture from supplier portals, EDI and email; reconciliation against receiving by branch; credits, rebates and promotional price checks; approval routing by location; and early-payment discount capture at volume.'],
    ['How long does it take to go live?', 'Most teams process their first live invoices within two weeks. Suppliers keep sending invoices exactly as they do today.'],
  ],
};

export const cta = {
  kicker: 'Ready to get started?',
  heading: 'See the AP agent run on your own invoices.',
  lede: "Send a few real invoices. We'll walk you through the nine steps on each one, with your ERP in mind.",
  contact: [
    ['Talk to an automation expert', '+1 (254) 326-1661 · info@starsoftware.co'],
    ['Already automating AP?', 'Ask about running the agent beside your current tool for a month and comparing the exception rates.'],
  ],
  form: {
    fields: [['name', 'Full name', 'text', 'name', true], ['email', 'Work email', 'email', 'email', true], ['company', 'Company', 'text', 'organization', false]],
    erpLabel: 'Your ERP',
    erps: ['NetSuite', 'SAP S/4HANA', 'Dynamics 365', 'QuickBooks', 'Sage Intacct', 'Oracle', 'Other'],
    drop: ['Drop invoices here or click to choose', 'PDF, PNG, JPG or TIFF, up to 10 MB each'],
    submit: 'Send sample invoices',
    privacy: 'Your files are used only to prepare the walkthrough and are deleted afterwards on request.',
  },
};
