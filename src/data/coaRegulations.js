// COA regulation content from the Website 2026 deck (Oct 30), slides 31 to
// 33 and 36, written by the Star team. Each item links to the official source.
// The regulations section (components/certs/CertStandards) shows a trimmed
// selection, as the client asked on Nov 17: per regulation its first
// sentence of what is required and of how Star helps, and up to two
// regulations called out on the certificate. The full wording stays here as
// the Star team's source copy (the FAQ below uses it in full).

export const regIntro = {
  heading: 'How Star helps support FDA, GMP and ISO quality requirements',
  text: [
    'Regulations require more than collecting a Certificate of Analysis. Manufacturers must demonstrate that their materials, specifications, quality decisions, and supporting records meet applicable requirements.',
    'Star helps automate certificate verification, detect discrepancies, and organize quality evidence so your team can identify potential problems before materials enter production.',
  ],
};

// One per industry tab. Each regulation: the COA field it governs (pin),
// code, title, what is required, how
// Star helps, why it matters, an optional note, and [label, url, source].
export const regIndustries = [
  {
    name: 'Pharmaceuticals',
    headline: "A Certificate of Analysis isn't enough. The results must meet your approved requirements.",
    lead: 'From APIs and excipients to packaging components, incomplete or incorrect supplier quality information can lead to delayed production, rejected batches, investigations, and potential patient-safety risks.',
    regs: [
      { pin: 'supplier', code: '21 CFR 211.84', title: 'Testing and approval or rejection of components, containers and closures', tag: 'Incoming materials',
        what: 'Incoming lots must be appropriately sampled, tested or examined and released by Quality Control before use. Supplier test reports may be relied upon for certain testing only under specified conditions, including establishing the reliability of supplier analyses.',
        how: 'Automatically matches supplier COAs to the material, lot, purchase order and approved specification. Flags missing information and out-of-specification results for QA review.',
        why: 'An unchecked supplier COA discrepancy could allow unsuitable material to progress toward manufacturing. Star supports earlier identification; it does not replace required identity testing, supplier reliability assessment or QC release.',
        link: ['Verify FDA requirement: 21 CFR 211.84', 'https://www.ecfr.gov/current/title-21/section-211.84', 'eCFR'] },
      { pin: 'spec', code: '21 CFR 211.160', title: 'Laboratory controls and approved specifications', tag: 'Specifications',
        what: 'Scientifically sound specifications, test procedures and laboratory controls must be established. Changes require appropriate Quality Control review and approval, and deviations must be recorded and justified.',
        how: 'Compares certificate results against approved specifications, including test names, values, units and revision levels. Flags results outside accepted ranges or documents referring to incorrect specifications.',
        why: 'Checking a COA against an obsolete specification can result in an incorrect quality assessment, even when the certificate looks acceptable.',
        link: ['Verify FDA requirement: 21 CFR 211.160', 'https://www.ecfr.gov/current/title-21/section-211.160', 'eCFR'] },
      { pin: 'results', code: '21 CFR 211.194', title: 'Complete and reliable laboratory evidence', tag: 'Laboratory records',
        what: 'Laboratory records must contain complete data from required testing, including sample identification, applicable methods, results and supporting information.',
        how: 'Extracts certificate test values, material identifiers and lot information into structured, searchable records, helping connect supplier-provided evidence with internal quality workflows.',
        why: 'Missing or fragmented laboratory evidence can make investigations and inspection preparation harder. A supplier COA alone, however, is not a substitute for all required laboratory raw data.',
        link: ['Verify FDA requirement: 21 CFR 211.194', 'https://www.ecfr.gov/current/title-21/section-211.194', 'eCFR'] },
      { pin: 'sign', code: '21 CFR Part 11', title: 'Electronic records and electronic signatures', tag: 'Conditional',
        what: 'When Part 11 applies, regulated electronic records and signatures must satisfy applicable controls for trustworthiness, reliability, security and accountability.',
        how: 'Connect certificate processing with controlled electronic-record systems, preserving review status, documents and decision history where configured.',
        why: 'Uncontrolled electronic records may create data-integrity and inspection risks. Part 11 compliance cannot be claimed without evaluating and validating the implemented system and its applicable controls.',
        link: ['Verify FDA requirement: 21 CFR Part 11', 'https://www.ecfr.gov/current/title-21/part-11', 'eCFR'] },
    ],
  },
  {
    name: 'Food and beverage',
    headline: 'Food safety starts before an ingredient reaches the production line.',
    lead: 'A missing allergen declaration, microbiological result, or supplier verification record may create expensive investigations, production holds, or food-safety risks.',
    regs: [
      { pin: 'supplier', code: '21 CFR 117.405', title: 'Supply-chain program',
        what: 'Covered receiving facilities must establish and implement a risk-based supply-chain program for raw materials and ingredients where an identified hazard requires a supply-chain-applied control, subject to regulatory exceptions.',
        how: 'Reviews incoming COA information against ingredient-specific test requirements, identifies missing certificates and connects supplier documentation to material and lot information.',
        why: 'Supplier documentation gaps may leave an important food-safety verification incomplete before ingredients enter manufacturing.',
        link: ['View 21 CFR 117.405', 'https://www.ecfr.gov/current/title-21/section-117.405', 'eCFR'] },
      { pin: 'results', code: '21 CFR 117.410', title: 'Supplier verification activities',
        what: 'Applicable programs must address approved suppliers, appropriate supplier verification activities, frequency, execution and documentation. Verification may involve testing, audits or reviewing relevant food-safety records.',
        how: 'Structures ingredient test data and can flag missing verification information or inconsistent results for follow-up, supporting documented supplier-record review.',
        why: 'Relying on certificates without the necessary supplier verification controls can leave a facility unable to demonstrate that relevant hazards are adequately addressed.',
        link: ['View 21 CFR 117.410', 'https://www.ecfr.gov/current/title-21/section-117.410', 'eCFR'] },
      { pin: 'product', code: '21 CFR 117.475', title: 'Supply-chain records',
        what: 'Applicable receiving facilities must document elements of their supply-chain programs, including relevant supplier approvals, verification activities, testing records, record reviews and corrective actions.',
        how: 'Organizes COAs and their extracted material/lot information for easier retrieval, traceability and association with supplier verification workflows.',
        why: 'Missing documentation can make it difficult to demonstrate that required supplier verification activities actually occurred.',
        link: ['View 21 CFR 117.475', 'https://www.ecfr.gov/current/title-21/section-117.475', 'eCFR'] },
    ],
    note: '21 CFR Part 11 does not generally apply to records required to be maintained under Part 117.',
  },
  {
    name: 'Medical devices',
    headline: 'Quality begins with the components that become your medical device.',
    lead: 'Unverified supplier materials and inconsistent quality evidence can affect component acceptance, traceability and downstream device quality.',
    regs: [
      { pin: 'supplier', code: 'FDA QMSR', title: '21 CFR Part 820',
        what: "Applicable finished medical-device manufacturers must maintain a quality management system under FDA's QMSR, which incorporates ISO 13485:2016.",
        how: 'Supports the purchasing and incoming-verification parts of that system by comparing supplier certificate information against approved material requirements.',
        why: 'If a supplied component has incorrect composition or missing test evidence, detecting it after manufacturing may lead to rework, investigation or product holds.',
        link: ['FDA QMSR official explanation', 'https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-management-system-regulation-qmsr', 'FDA'] },
      { pin: 'spec', code: 'ISO 13485:2016', title: 'Clauses 7.4.1 to 7.4.3, purchasing',
        what: 'Purchasing controls include supplier evaluation, purchasing information and verification that purchased product meets specified requirements.',
        how: 'Checks supplier, material, lot, specifications and certificate results; records discrepancies and supports the incoming-quality review process.',
        why: 'An accepted but nonconforming component can create downstream quality problems. A consistent verification workflow helps QA identify certificate-level issues earlier.',
        link: ['ISO 13485 standard information', 'https://www.iso.org/standard/59752.html', 'ISO'] },
      { pin: 'product', code: 'ISO 13485:2016', title: 'Clauses 7.5.8 and 7.5.9, identification and traceability',
        what: 'Applicable identification and traceability controls must be established and maintained.',
        how: 'Captures relevant supplier and lot identifiers from COAs and links them to purchasing or material records through configured integrations.',
        why: 'When a material issue is discovered, being able to locate supporting certificate information quickly can help investigations and containment.',
        link: ['ISO 13485 standard information', 'https://www.iso.org/standard/59752.html', 'ISO'] },
    ],
  },
  {
    name: 'General manufacturing',
    headline: 'A material certificate should prove quality, not simply accompany the shipment.',
    lead: 'In steel, automotive components, fabricated products and precision engineering, one overlooked grade or test-result discrepancy can affect downstream production and customer acceptance.',
    regs: [
      { pin: 'supplier', code: 'ISO 9001:2015', title: 'Clause 8.4, externally provided products and services',
        what: 'Organizations establish suitable controls over external providers and determine verification activities for purchased materials and other externally supplied outputs.',
        how: 'Reads material certificates, validates grade and test results against approved specifications, and highlights supplier discrepancies.',
        why: 'Wrong or unverified materials can create scrap, supplier disputes, production delays and customer rejections.',
        link: ['ISO 9001 standard information', 'https://www.iso.org/standard/62085.html', 'ISO'] },
      { pin: 'release', code: 'ISO 9001:2015', title: 'Clause 8.6, release of products and services',
        what: 'Planned verification arrangements must be satisfactorily completed before release, unless otherwise appropriately approved.',
        how: 'Makes relevant certificate verification results available to support release decisions and flags unresolved issues for review.',
        why: 'Faster access to verification evidence can reduce delays while making it easier to identify outstanding certificate exceptions.',
        link: ['ISO 9001 standard information', 'https://www.iso.org/standard/62085.html', 'ISO'] },
      { pin: 'results', code: 'ISO 9001:2015', title: 'Clause 8.7, control of nonconforming outputs',
        what: 'Nonconforming outputs must be identified and controlled to prevent unintended use or delivery.',
        how: "Flags out-of-spec results, wrong grades and missing certificate information that can feed a customer's nonconformance workflow.",
        why: 'Detecting a material mismatch before it reaches production can prevent a much more expensive downstream correction.',
        link: ['ISO 9001 standard information', 'https://www.iso.org/standard/62085.html', 'ISO'] },
    ],
    note: 'For general manufacturing, ISO 9001 is a quality management standard, not an FDA regulation. It is usually voluntary unless required by contracts or other applicable obligations.',
  },
];

// Slide 36.
const p = (t) => `<p>${t}</p>`;
export const regFaq = [
  { id: 'coa-fda', question: 'Can AI COA automation help with FDA compliance?', html: p('Yes. AI COA automation can support specific FDA-regulated quality processes by extracting supplier test results, comparing them with approved material specifications, identifying discrepancies and maintaining organized verification evidence. However, it does not replace required testing, supplier qualification, Quality Control decisions or regulatory-compliant system controls.') },
  { id: 'coa-verify', question: 'Does FDA require manufacturers to verify supplier COAs?', html: p('Requirements vary by product. For example, under 21 CFR 211.84, pharmaceutical manufacturers must apply appropriate testing and approval controls to incoming components. Reliance on supplier analytical results is permitted only under specified conditions, including establishing supplier reliability.') },
  { id: 'coa-qms', question: 'Can COA automation replace a QMS?', html: p('No. COA automation supports specific quality processes, particularly incoming material verification, specification checking and quality documentation. A full QMS also includes wider responsibilities such as audits, training, CAPA, change control, design controls where applicable, and management oversight.') },
  { id: 'coa-approve', question: 'Can Star automatically approve or reject materials?', html: p("Star can identify certificate-level exceptions and support configurable review workflows. Final material disposition must remain governed by the manufacturer's approved procedures and authorized quality personnel. A passing supplier COA alone does not establish that every required release condition has been met.") },
];
