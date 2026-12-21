// MTR compliance and standards content from the Website 2026 deck
// (Oct 30), slides 15 to 18, written by the Star team. Kept word for word:
// they asked for the content not to be shortened. Each standard links to its
// official source so visitors can verify it.

export const complianceIntro = {
  heading: 'How Star helps support material compliance and traceability',
  question: 'Every steel shipment comes with specifications. But does every MTR prove that the material meets them?',
  text: 'Star automatically extracts chemical composition, mechanical properties, heat numbers, material grades, and test results from MTRs and mill certificates. It helps verify certificate data against the applicable material specifications and customer requirements, flagging discrepancies before they become production delays, rejected shipments, or costly rework.',
};

// Slide 16. `segment` is the segment below whose standards apply; `page` is
// the industry page, where the site has one. The standards section
// (components/certs/CertStandards) shows each sector's standards, `helps`
// as its points and its segment's headline (Nov 17 client request: less
// text); the full wording below is kept as the Star team's source copy.
export const sectors = [
  { sector: 'Steel service centers', standards: 'ASTM A6/A6M, ASTM A370, ISO 9001, EN 10204', helps: 'Incoming certificate verification, grade checking, heat traceability', segment: 0, page: ['Explore metal service centers', '/industries/metal-service-centers/'] },
  { sector: 'Steel mills / manufacturers', standards: 'ASTM A6/A6M, A20/A20M, A480/A480M, applicable product specifications', helps: 'Chemical and mechanical results, test completeness, certification', segment: 1, page: ['Explore steel and metal manufacturing', '/industries/steel-metal-manufacturing/'] },
  { sector: 'Structural fabricators', standards: 'AISC 207, AWS D1.1, ASTM A6/A6M', helps: 'Heat/MTR traceability, base-material checks, fabrication quality evidence', segment: 2, page: ['Explore metal fabrication', '/industries/metal-fabrication/'] },
  { sector: 'Pressure-vessel and energy suppliers', standards: 'ASTM A20/A20M, ASME material specifications, API 5L where applicable', helps: 'Material specification matching, required tests, documentation and traceability', segment: 1 },
];

// Slide 17. Fields: what the standard addresses, how Star helps, business
// importance, an optional note, and the verify link [label, url, source].
export const segments = [
  {
    name: 'Steel service centers and metal distributors',
    short: 'Service centers',
    headline: 'The wrong grade can leave your warehouse with the right paperwork attached.',
    lead: 'When a service center handles thousands of plates, coils, bars and sheets, a single heat-number mismatch or overlooked chemistry value can put customer orders at risk.',
    standards: [
      {
        pin: 'grade', code: 'ASTM A6/A6M', title: 'General requirements for structural steel', sub: 'Rolled structural bars, plates, shapes and sheet piling',
        what: 'General material requirements such as chemical analysis, mechanical testing, product identification and marking for applicable structural steel products. The specific material grade standard and contract determine the acceptance criteria.',
        how: 'Extracts grade, heat number, chemical elements, yield strength, tensile strength and elongation from MTRs, then compares reported values against the configured applicable specification.',
        why: "A service center may sell material marked for one specification even though its certificate doesn't establish all the required properties. Identifying that discrepancy before shipping can help prevent customer rejections and supplier disputes.",
        link: ['Verify ASTM A6/A6M requirements', 'https://store.astm.org/a0006_a0006m-24b.html', 'ASTM Store'],
      },
      {
        pin: 'mech', code: 'ASTM A370', title: 'Mechanical testing of steel products', sub: 'Mechanical test methods and definitions',
        what: 'Standardized testing methods for tensile, bend, hardness and impact testing of steel products, as applicable.',
        how: "Reads reported mechanical-test results and can verify that expected properties are present and within the applicable material specification's limits.",
        why: 'A certificate listing tensile strength does not necessarily establish every required mechanical property. Missing yield strength, elongation, or impact-test data can create an incomplete customer certification package.',
        note: 'ASTM A370 primarily defines testing methods; it does not universally set the acceptance limits for every grade.',
        link: ['Verify ASTM A370', 'https://store.astm.org/standards/a370', 'ASTM Store'],
      },
      {
        pin: 'heat', code: 'ISO 9001', title: 'Clauses 8.4, 8.5.2, 8.6 and 8.7', sub: 'Supplier control, identification and traceability, release and nonconformance',
        what: 'Controlling externally supplied products, identifying and tracing outputs where required, conducting release verification, and controlling nonconforming outputs.',
        how: 'Associates supplier certificates with material and heat identifiers, records verification outcomes, and flags discrepancies for quality review.',
        why: 'Customers increasingly expect distributors to retrieve the correct MTR for the steel supplied. Missing traceability records can create problems even when the physical material is acceptable.',
        link: ['ISO 9001 standard information', 'https://www.iso.org/standard/62085.html', 'ISO'],
      },
    ],
    cta: "Know what you're receiving, and prove what you're shipping.",
  },
  {
    name: 'Steel mills and metal manufacturers',
    short: 'Mills and manufacturers',
    headline: 'Producing the right steel is only half the job. You must also demonstrate that it meets the specification.',
    lead: 'Chemical composition, mechanical-test results, heat treatment, supplementary requirements and documented evidence can all affect material acceptance.',
    standards: [
      {
        pin: 'supp', code: 'ASTM A20/A20M', title: 'Steel plates for pressure vessels',
        what: 'General requirements for applicable pressure-vessel steel plates, including material production, chemical analysis, mechanical testing and supplementary requirements.',
        how: 'Compares certificate data against the applicable plate specification and purchase-order requirements, including required chemistry and mechanical properties.',
        why: "Pressure-vessel plate requirements may include additional tests or restrictions. A standard-looking MTR can be insufficient when a customer's project calls for supplementary testing.",
        note: 'Example: A purchaser orders ASTM A516 Grade 70 plate with a contractually specified impact-test requirement. Star can flag an MTR that lacks the required results for investigation.',
        link: ['Verify ASTM A20/A20M', 'https://store.astm.org/a0020_a0020m-18.html', 'ASTM Store'],
      },
      {
        pin: 'chem', code: 'ASTM A480/A480M', title: 'Stainless steel plate, sheet and strip',
        what: 'General requirements for applicable flat-rolled stainless steel products, including chemical composition and mechanical testing, with additional requirements where specified.',
        how: 'Checks the reported chemistry and mechanical properties against the ordered grade and applicable specification, including limits and additional contract requirements.',
        why: 'Incorrect chemistry or missing test information can turn an otherwise usable stainless-steel shipment into a customer rejection.',
        link: ['Verify ASTM A480/A480M', 'https://store.astm.org/standards/a480_a480m', 'ASTM Store'],
      },
      {
        pin: 'product', code: 'API 5L', title: 'Specification for line pipe',
        what: 'Manufacturing and technical requirements for seamless and welded steel line pipe, including material properties, inspection, testing, marking and traceability.',
        how: 'Can extract pipe grade, manufacturing identifiers and test results, and compare MTR evidence against applicable API 5L purchase requirements.',
        why: 'Missing required testing or traceability documentation can delay pipe acceptance on energy-sector projects. Some verification requirements also depend on the product specification level and ordered options.',
        link: ['API announcement: 47th edition of API 5L', 'https://www.api.org/news-policy-and-issues/news/2026/06/02/api-announces-47th-edition-of-api-specification-5l', 'API'],
      },
    ],
    cta: 'Automate verification of chemical, mechanical and specification requirements across your mill certificates.',
  },
  {
    name: 'Structural steel fabrication and construction',
    short: 'Fabrication and construction',
    headline: 'What happens when the steel has already been cut or welded, and its certificate cannot be traced?',
    lead: "For fabricators, a missing heat number or incorrect material certificate isn't just an administrative problem. It can delay fabrication approval, trigger reinspection and cause costly corrective work.",
    standards: [
      {
        pin: 'heat', code: 'AISC 207-25', title: 'Standard for certification programs',
        what: 'Quality-management requirements for applicable AISC certification programs, including controls for material identification, traceability, inspection and fabrication processes.',
        how: 'Connects MTR information with heat numbers, material identifiers, receiving records and fabrication documents. This supports maintaining material evidence across receiving and production.',
        why: 'If a beam or plate loses its identification during cutting or fabrication, the fabricator may struggle to demonstrate which certified material was used.',
        note: 'The previous AISC 207-20 edition explicitly required documented procedures to preserve heat and MTR identity through fabrication. The revised AISC 207-25 became effective February 1, 2026; users should check its current clauses against their certification scope.',
        link: ['Verify AISC 207-25', 'https://www.aisc.org/aisc/publications/current-standards/aisc-207/', 'AISC'],
      },
      {
        pin: 'grade', code: 'AWS D1.1/D1.1M', title: 'Structural welding code, steel',
        what: 'Welding procedure qualification, welder qualification, fabrication, inspection and acceptance requirements for applicable welded steel structures.',
        how: 'Supports base-material documentation by validating MTR grade and property information against project requirements and making relevant certificates retrievable for welding-quality reviews.',
        why: 'A mismatch between specified and supplied base material may require investigation before fabrication. It can affect material acceptance and the suitability of the planned welding procedures.',
        note: "Important: Star's MTR automation does not perform weld inspection or replace WPS/PQR qualification, welder qualification or nondestructive testing.",
        link: ['Verify AWS D1.1', 'https://cm.aws.org/standards-and-publications/codes-and-standards/d1-1/', 'American Welding Society'],
      },
      {
        pin: 'spec', code: 'ASTM A6/A6M', title: 'Structural steel material requirements',
        what: 'General requirements for applicable structural steel materials, including identification, chemistry and mechanical properties.',
        how: 'Compares MTR results with the ordered ASTM material grade, verifies expected fields and flags missing or incorrect material-identification information.',
        why: 'Catching a grade or heat mismatch before cutting or welding can reduce downstream material substitution investigations.',
        link: ['View ASTM A6/A6M', 'https://store.astm.org/a0006_a0006m-24b.html', 'ASTM Store'],
      },
    ],
    cta: 'Protect heat traceability from receiving through fabrication.',
  },
];

// Slide 18.
export const en10204 = {
  kicker: 'EN 10204',
  heading: 'Is the certificate you received actually the certificate your customer ordered?',
  lead: 'The standard defines different types of inspection documents supplied for metallic products. European customers often ask for a particular type, and an MTR can look complete without being the type the purchase order requires.',
  types: [
    ['2.1', 'Declaration of compliance with the order, without test results.'],
    ['2.2', 'Test report based on nonspecific inspection.'],
    ['3.1', "Inspection certificate with specific inspection results, validated by the manufacturer's authorized representative independent of manufacturing."],
    ['3.2', "Inspection certificate involving the manufacturer and an authorized purchaser's or designated independent inspector."],
  ],
  how: 'Extracts certificate type, manufacturer information, heat identifiers, test results and relevant validation details. It can flag when the supplied document appears inconsistent with the certificate type required by the purchase order.',
  why: 'A project requiring an EN 10204 Type 3.2 certificate generally cannot be satisfied merely by providing a Type 3.1 certificate. Even correct chemical and mechanical results do not resolve an incorrect inspection-document type.',
  note: 'Star can help detect document-level mismatches, but it cannot independently establish certificate authenticity or substitute for the required third-party inspection.',
  link: ['NEN EN 10204 standard', 'https://www.nen.nl/en/nen-en-10204-2004-en-95076'],
};

// "More FAQ" (slide 23): Star's published "Top 20 FAQs about MTR and COA
// automation", MTR half.
const p = (t) => `<p>${t}</p>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
export const moreFaq = [
  { id: 'm20-1', question: 'What is MTR automation?', html: p('MTR automation is the use of AI, OCR, and intelligent document processing technologies to automatically extract, validate, and digitize data from Material Test Reports (MTRs). It eliminates manual data entry while improving speed, accuracy, and traceability.') },
  { id: 'm20-3', question: 'How does AI extract data from Material Test Reports?', html: p('AI-powered MTR automation uses Optical Character Recognition (OCR) and machine learning models to identify, extract, classify, and validate information such as heat numbers, chemical composition, mechanical properties, material grades, and specifications from various report formats.') },
  { id: 'm20-4', question: 'What information can be extracted from an MTR automatically?', html: p('An MTR automation solution can extract:') + ul(['Heat numbers', 'Material grades', 'Mill information', 'Chemical composition', 'Mechanical properties', 'ASTM, ASME, EN, and DIN standards', 'Lot and batch details', 'Customer-specific fields']) },
  { id: 'm20-5', question: 'Can MTR automation handle different supplier formats?', html: p('Yes. Modern AI-based MTR automation platforms can process MTRs from multiple mills and suppliers regardless of layout, language, or document structure. The system learns and adapts to new formats over time.') },
  { id: 'm20-7', question: 'How does MTR automation improve material traceability?', html: p('MTR automation creates a searchable digital repository of material certificates linked to ERP, MES, or quality systems. This enables instant retrieval of material history, compliance records, and audit documentation.') },
  { id: 'm20-9', question: 'Can MTR automation integrate with ERP systems?', html: p('Yes. Most MTR automation platforms integrate with ERP systems such as SAP ERP, Oracle ERP Cloud, Microsoft Dynamics 365, and quality management systems to automate data transfer and eliminate manual uploads.') },
];
